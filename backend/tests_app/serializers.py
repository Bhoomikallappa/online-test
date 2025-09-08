from rest_framework import serializers
from .models import UserTestAttempt, Question, Topic, Test

# -------------------------------
# Basic Serializers
# -------------------------------
class QuestionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Question
        fields = ['id', 'text', 'option_a', 'option_b', 'option_c', 'option_d', 'correct_answer', 'test']

class TopicSerializer(serializers.ModelSerializer):
    class Meta:
        model = Topic
        fields = '__all__'

class TestSerializer(serializers.ModelSerializer):
    class Meta:
        model = Test
        fields = '__all__'

# -------------------------------
# Submit Test Serializer
# -------------------------------
class SubmitTestSerializer(serializers.Serializer):
    answers = serializers.DictField(child=serializers.CharField(max_length=1))

# -------------------------------
# User Test Attempt Serializer
# -------------------------------
class UserTestAttemptSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source="user.username", read_only=True)
    topic = serializers.CharField(source="test.topic.title", read_only=True)
    test_title = serializers.CharField(source="test.title", read_only=True)

    total_questions = serializers.SerializerMethodField()
    correct = serializers.SerializerMethodField()
    wrong = serializers.SerializerMethodField()
    not_attempted = serializers.SerializerMethodField()

    class Meta:
        model = UserTestAttempt
        fields = [
            "id",
            "username",
            "topic",
            "test_title",
            "score",
            "answers",
            "completed",
            "started_at",
            "submitted_at",
            "test",
            "total_questions",
            "correct",
            "wrong",
            "not_attempted",
        ]
        read_only_fields = ["user", "started_at", "submitted_at"]

    # -------------------------------
    # Serializer Methods
    # -------------------------------
    def get_total_questions(self, obj):
        return obj.test.questions.count()

    def get_correct(self, obj):
        if not obj.answers:
            return 0
        count = 0
        for q_id, ans in obj.answers.items():
            if not ans.strip():
                continue  # ignore empty/unattempted
            try:
                question = Question.objects.get(id=q_id)
                if ans.upper() == question.correct_answer.upper():
                    count += 1
            except Question.DoesNotExist:
                continue
        return count

    def get_wrong(self, obj):
        if not obj.answers:
            return 0
        wrong = 0
        for q_id, ans in obj.answers.items():
            if not ans.strip():
                continue  # ignore empty/unattempted
            try:
                question = Question.objects.get(id=q_id)
                if ans.upper() != question.correct_answer.upper():
                    wrong += 1
            except Question.DoesNotExist:
                continue
        return wrong

    def get_not_attempted(self, obj):
        total = obj.test.questions.count()
        if not obj.answers:
            answered = 0
        else:
            # Count only answers that are non-empty
            answered = sum(1 for ans in obj.answers.values() if ans.strip())
        return max(total - answered, 0)
