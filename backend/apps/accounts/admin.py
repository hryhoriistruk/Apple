from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, Address


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ["email", "username", "phone", "is_verified", "is_staff", "created_at"]
    list_filter = ["is_verified", "is_staff", "is_superuser"]
    search_fields = ["email", "username", "phone"]
    ordering = ["-created_at"]
    fieldsets = BaseUserAdmin.fieldsets + (
        ("Additional Info", {"fields": ("phone", "is_verified")}),
    )


class AddressInline(admin.TabularInline):
    model = Address
    extra = 1


@admin.register(Address)
class AddressAdmin(admin.ModelAdmin):
    list_display = ["user", "name", "city", "is_default"]
    list_filter = ["is_default"]
    search_fields = ["user__email", "full_name", "city"]
