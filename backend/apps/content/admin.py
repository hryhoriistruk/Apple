from django.contrib import admin
from .models import Banner, BlogPost, Store


@admin.register(Banner)
class BannerAdmin(admin.ModelAdmin):
    list_display = ["title", "is_active", "order", "created_at"]
    list_filter = ["is_active"]
    search_fields = ["title"]


@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = ["title", "slug", "category", "is_published", "published_at", "created_at"]
    list_filter = ["is_published", "category"]
    search_fields = ["title", "slug"]
    prepopulated_fields = {"slug": ("title",)}
    date_hierarchy = "published_at"


@admin.register(Store)
class StoreAdmin(admin.ModelAdmin):
    list_display = ["name", "city", "phone", "is_active"]
    list_filter = ["is_active", "city"]
    search_fields = ["name", "city", "address"]
