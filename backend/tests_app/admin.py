from django.contrib import admin
from .models import Topic, Question, Test, UserTestAttempt
admin.site.register(Topic); admin.site.register(Question); admin.site.register(Test); admin.site.register(UserTestAttempt)
