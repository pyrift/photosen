from .models import *
from .form import *
from django.shortcuts import render, redirect, get_object_or_404


def home_page(request):
    posts = Post.objects.all()  # Ko'plikda 'posts'
    context = {
        'posts': posts,  # Contextda ham 'posts'
    }
    return render(request, 'index.html', context)


def contact(request):
    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('contact')
    else:
        form = ContactForm()
    context = {
        'form': form
    }
    return render(request, 'contact.html', context)


def photo_page(request, pk=None):
    if pk:
        # Agar pk berilgan bo'lsa, o'sha Post'ni olamiz
        post = get_object_or_404(Post, pk=pk)
        photos = Gallery.objects.filter(connected=post)  # ✅ Shu Post ga tegishli Gallery
    else:
        photos = Gallery.objects.all()

    context = {
        'photos': photos,
        'post': post,
    }
    return render(request, 'single.html', context)


def services(request):
    services = Services.objects.all()
    context = {
        "services": services,
    }
    return render(request, 'services.html', context)


def about(request):
    frendes = Friends.objects.all()
    about = About.objects.all()
    context = {
        "about": about,
        "frendes": frendes,
    }
    return render(request, 'about.html', context)
