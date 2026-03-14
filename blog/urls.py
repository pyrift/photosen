from django.contrib import admin
from django.urls import path, include
from .views import *

urlpatterns = [
    path('',home_page,name='home'),
    path('contact/',contact,name='contact'),
    path("photo/<int:pk>/",photo_page,name='photo'),
    path("services/",services,name='services'),
    path("about/",about,name='about'),
    ]
