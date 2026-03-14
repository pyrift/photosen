from django.db import models


class CreateDate(models.Model):
    created_at = models.DateTimeField(auto_now_add=True, null=True, blank=True)
    updated_at = models.DateTimeField(auto_now=True, null=True, blank=True)

    def str(self):
        return str(self.created_at)

    class Meta:
        abstract = True





class Friends(CreateDate):
    full_name = models.CharField(max_length=100)
    information = models.TextField()
    image = models.ImageField(upload_to='friends/%Y/%m')

    def str(self):
        return str(self.full_name)


class About(CreateDate):
    title = models.CharField(max_length=100)
    image = models.ImageField(upload_to='about/%Y/%m')
    friends = models.ManyToManyField(Friends)
    description = models.TextField()

    def str(self):
        return str(self.title)


class Services(CreateDate):
    title = models.CharField(max_length=100)
    description = models.TextField()
    cost = models.IntegerField()

    def str(self):
        return str(self.title)


class Contact(models.Model):

    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    email = models.EmailField()
    subject = models.TextField()
    message = models.TextField()

    def str(self):
        return self.first_name

class Post(CreateDate):
    post = models.ForeignKey(Contact, on_delete=models.CASCADE)
    title = models.CharField(max_length=100)
    image = models.ImageField(upload_to='posts/%Y/%m')

    def str(self):
        return str(self.title)

class Gallery(CreateDate):
    connected = models.ForeignKey(Post, on_delete=models.CASCADE, null=True, blank=True)
    image = models.ImageField(upload_to='gallery/%Y/%m')
    title = models.CharField(max_length=100)
    description = models.TextField()

    def str(self):
        return str(self.image)