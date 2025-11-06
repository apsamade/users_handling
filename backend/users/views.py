from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.contrib.auth import get_user_model
from .serializers import UserSerializer, UserCreateSerializer, UserUpdateSerializer

User = get_user_model()


class UserViewSet(viewsets.ModelViewSet):
    """
    ViewSet pour gérer les utilisateurs.
    
    list: Liste tous les utilisateurs
    create: Crée un nouvel utilisateur
    retrieve: Récupère un utilisateur par ID
    update: Met à jour un utilisateur
    partial_update: Met à jour partiellement un utilisateur
    destroy: Supprime un utilisateur
    toggle_active: Bascule l'état actif/inactif d'un utilisateur
    """
    queryset = User.objects.all().order_by('-date_joined')
    serializer_class = UserSerializer
    
    def get_serializer_class(self):
        if self.action == 'create':
            return UserCreateSerializer
        elif self.action in ['update', 'partial_update']:
            return UserUpdateSerializer
        return UserSerializer
    
    @action(detail=True, methods=['post'])
    def toggle_active(self, request, pk=None):
        """Bascule l'état actif/inactif d'un utilisateur."""
        user = self.get_object()
        user.is_active = not user.is_active
        user.save()
        serializer = self.get_serializer(user)
        return Response(serializer.data)

