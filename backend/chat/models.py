from django.db import models
from accounts.models import User
from properties.models import Property

class ChatRoom(models.Model):
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name='student_chat_rooms')
    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name='owner_chat_rooms')
    property = models.ForeignKey(Property, on_delete=models.CASCADE, related_name='chat_rooms')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('student', 'owner', 'property')

class Message(models.Model):
    room = models.ForeignKey(ChatRoom, on_delete=models.CASCADE, related_name='messages')
    sender = models.ForeignKey(User, on_delete=models.CASCADE)
    content = models.TextField()
    timestamp = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)
