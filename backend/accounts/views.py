from rest_framework import status, views, generics, permissions
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from .models import User, UserProfile, KYCVerification
from .serializers import (
    UserSerializer,
    UserProfileSerializer,
    RegisterSerializer,
    KYCVerificationSerializer
)

class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        refresh = RefreshToken.for_user(user)
        return Response({
            'user': UserSerializer(user).data,
            'tokens': {
                'refresh': str(refresh),
                'access': str(refresh.access_token),
            }
        }, status=status.HTTP_201_CREATED)

class LoginView(views.APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')
        user = authenticate(username=username, password=password)
        if not user:
            try:
                u = User.objects.get(email=username)
                user = authenticate(username=u.username, password=password)
            except User.DoesNotExist:
                pass
        
        if user:
            refresh = RefreshToken.for_user(user)
            return Response({
                'user': UserSerializer(user).data,
                'tokens': {
                    'refresh': str(refresh),
                    'access': str(refresh.access_token),
                }
            })
        return Response({'detail': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)

class UserProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user

class KYCListCreateView(generics.ListCreateAPIView):
    serializer_class = KYCVerificationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        if self.request.user.role == 'ADMIN':
            return KYCVerification.objects.all().order_by('-submitted_at')
        return KYCVerification.objects.filter(owner=self.request.user).order_by('-submitted_at')

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

class KYCStatusUpdateView(generics.UpdateAPIView):
    serializer_class = KYCVerificationSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = KYCVerification.objects.all()

    def update(self, request, *args, **kwargs):
        if request.user.role != 'ADMIN':
            return Response({'detail': 'Admin permission required'}, status=status.HTTP_403_FORBIDDEN)
        instance = self.get_object()
        new_status = request.data.get('status')
        instance.status = new_status
        instance.admin_notes = request.data.get('admin_notes', instance.admin_notes)
        instance.save()
        if new_status == 'APPROVED':
            instance.owner.is_verified = True
            instance.owner.save()
        return Response(KYCVerificationSerializer(instance).data)
