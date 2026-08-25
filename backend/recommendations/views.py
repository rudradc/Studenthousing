from rest_framework import views, permissions, status
from rest_framework.response import Response
from properties.models import Property
from properties.serializers import PropertySerializer

def calculate_property_match_score(profile_data, property_obj):
    score = 70.0 # Base score
    reasons = []

    budget_max = float(profile_data.get('budget_max', 25000))
    budget_min = float(profile_data.get('budget_min', 3000))
    rent = float(property_obj.rent_per_month)

    if budget_min <= rent <= budget_max:
        score += 15
        reasons.append(f"Fits within your budget of ₹{rent:,.0f}/mo")
    elif rent < budget_min:
        score += 10
        reasons.append("Below your budget range (Great savings)")
    else:
        diff_pct = (rent - budget_max) / budget_max
        penalty = min(25, diff_pct * 30)
        score -= penalty
        reasons.append(f"Above max target budget by ₹{rent - budget_max:,.0f}")

    dist = float(property_obj.distance_to_university_km)
    if dist <= 1.0:
        score += 15
        reasons.append(f"Ultra close: Only {dist:.1f} km from university campus")
    elif dist <= 3.0:
        score += 10
        reasons.append(f"Convenient distance: {dist:.1f} km from campus")
    else:
        score += 3
        reasons.append(f"{dist:.1f} km from university campus")

    pref_type = profile_data.get('preferred_room_type', 'PG')
    if property_obj.property_type == pref_type:
        score += 10
        reasons.append(f"Matches preferred room type ({property_obj.get_property_type_display()})")

    if property_obj.owner.is_verified:
        score += 5
        reasons.append("Verified Landlord listing")

    if property_obj.rating_avg >= 4.5:
        score += 5
        reasons.append(f"Top-rated property ({property_obj.rating_avg} ★)")

    if property_obj.wifi_available and property_obj.ac_available:
        score += 5
        reasons.append("Includes High-speed WiFi + AC")
    if property_obj.food_included:
        score += 5
        reasons.append("Daily meals included")

    final_score = int(min(99, max(45, score)))
    return final_score, reasons

class AIRecommendationMatchView(views.APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        profile_data = request.data
        university_id = profile_data.get('university_id')
        
        properties = Property.objects.filter(status='APPROVED')
        if university_id:
            properties = properties.filter(university_id=university_id)

        results = []
        for prop in properties:
            match_score, reasons = calculate_property_match_score(profile_data, prop)
            prop_data = PropertySerializer(prop, context={'request': request}).data
            prop_data['ai_match'] = {
                'match_score': match_score,
                'reasons': reasons
            }
            results.append(prop_data)

        results.sort(key=lambda x: x['ai_match']['match_score'], reverse=True)
        return Response(results)
