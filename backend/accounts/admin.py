from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User
@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ('email','full_name','is_staff','is_superuser'); ordering = ('email',); search_fields = ('email','full_name')
