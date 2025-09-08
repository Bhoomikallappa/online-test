
from django.db import models
from django.conf import settings


class Topic(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.title


class Test(models.Model):
    topic = models.ForeignKey(Topic, on_delete=models.CASCADE, related_name="tests")
    title = models.CharField(max_length=200)
    duration_seconds = models.IntegerField(default=600)  # 10 min default
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title


class Question(models.Model):
    test = models.ForeignKey(Test, on_delete=models.CASCADE, related_name="questions")
    text = models.CharField(max_length=500)
    option_a = models.CharField(max_length=200)
    option_b = models.CharField(max_length=200)
    option_c = models.CharField(max_length=200)
    option_d = models.CharField(max_length=200)
    correct_answer = models.CharField(
        max_length=1,
        choices=[('A','A'),('B','B'),('C','C'),('D','D')]
    )

    def __str__(self):
        return self.text


class UserTestAttempt(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    test = models.ForeignKey(Test, on_delete=models.CASCADE)
    started_at = models.DateTimeField(auto_now_add=True)
    submitted_at = models.DateTimeField(null=True, blank=True)
    answers = models.JSONField(default=dict)
    score = models.FloatField(null=True, blank=True)
    completed = models.BooleanField(default=False)

    def time_taken_seconds(self):
        if not self.submitted_at:
            return None
        return int((self.submitted_at - self.started_at).total_seconds())

    def __str__(self):
        return f"{self.user.username} - {self.test.title}"
