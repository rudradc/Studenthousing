from rest_framework import views, permissions, status
from rest_framework.response import Response
from properties.models import Property

class FraudAlertListView(views.APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        if request.user.role != 'ADMIN':
            return Response({'detail': 'Admin permission required'}, status=status.HTTP_403_FORBIDDEN)

        flagged = []
        for prop in Property.objects.all():
            risk_reasons = []
            if not prop.owner.is_verified:
                risk_reasons.append("Landlord KYC unverified")
            if float(prop.rent_per_month) < 2000:
                risk_reasons.append("Unusually low price (< ₹2,000)")
            
            if risk_reasons:
                flagged.append({
                    'property_id': prop.id,
                    'title': prop.title,
                    'owner': prop.owner.username,
                    'rent': float(prop.rent_per_month),
                    'risk_level': 'HIGH' if len(risk_reasons) > 1 else 'MEDIUM',
                    'reasons': risk_reasons
                })

        return Response(flagged)
