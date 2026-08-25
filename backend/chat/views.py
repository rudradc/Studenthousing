from rest_framework import serializers, generics, permissions, status
from rest_framework.response import Response
from .models import ChatRoom, Message
from properties.models import Property
from accounts.serializers import UserSerializer
from properties.serializers import PropertySerializer

class MessageSerializer(serializers.ModelSerializer):
    sender_name = serializers.CharField(source='sender.username', read_only=True)
    sender_avatar = serializers.CharField(source='sender.avatar', read_only=True)

    class Meta:
        model = Message
        fields = '__all__'

class ChatRoomSerializer(serializers.ModelSerializer):
    student_details = UserSerializer(source='student', read_only=True)
    owner_details = UserSerializer(source='owner', read_only=True)
    property_details = PropertySerializer(source='property', read_only=True)
    last_message = serializers.SerializerMethodField()

    class Meta:
        model = ChatRoom
        fields = '__all__'

    def get_last_message(self, obj):
        last = obj.messages.order_by('-timestamp').first()
        if last:
            return MessageSerializer(last).data
        return None

class ChatRoomListCreateView(generics.ListCreateAPIView):
    serializer_class = ChatRoomSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        return ChatRoom.objects.filter(student=user) | ChatRoom.objects.filter(owner=user)

    def create(self, request, *args, **kwargs):
        property_id = request.data.get('property')
        try:
            prop = Property.objects.get(pk=property_id)
        except Property.DoesNotExist:
            return Response({'detail': 'Property not found'}, status=status.HTTP_404_NOT_FOUND)

        student = request.user
        owner = prop.owner
        
        room, _ = ChatRoom.objects.get_or_create(student=student, owner=owner, property=prop)
        initial_msg = request.data.get('initial_message')
        if initial_msg:
            Message.objects.create(room=room, sender=student, content=initial_msg)
            
        return Response(ChatRoomSerializer(room, context={'request': request}).data, status=status.HTTP_201_CREATED)

class MessageListCreateView(generics.ListCreateAPIView):
    serializer_class = MessageSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        room_id = self.kwargs.get('room_id')
        return Message.objects.filter(room_id=room_id).order_by('timestamp')

    def perform_create(self, serializer):
        room_id = self.kwargs.get('room_id')
        room = ChatRoom.objects.get(pk=room_id)
        serializer.save(room=room, sender=self.request.user)
