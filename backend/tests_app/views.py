from django.shortcuts import get_object_or_404
from django.utils import timezone

from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.generics import ListAPIView, RetrieveAPIView
from .models import Topic, Test, Question, UserTestAttempt
from .serializers import (
    TopicSerializer,
    TestSerializer,
    QuestionSerializer,
    UserTestAttemptSerializer,
)

class TopicList(ListAPIView):
    queryset = Topic.objects.all()
    serializer_class = TopicSerializer


class QuestionListByTopic(APIView):
    def get(self, request, topic_id):
        questions = Question.objects.filter(test__topic__id=topic_id)
        serializer = QuestionSerializer(questions, many=True)
        return Response(serializer.data)

# Get test detail
class TestDetail(RetrieveAPIView):
    queryset = Test.objects.all()
    serializer_class = TestSerializer


class UserTestAttemptListCreate(generics.ListCreateAPIView):
    serializer_class = UserTestAttemptSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return UserTestAttempt.objects.filter(user=self.request.user).order_by("-started_at")

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class UserTestAttemptSubmit(generics.UpdateAPIView):
    serializer_class = UserTestAttemptSerializer
    queryset = UserTestAttempt.objects.all()
    permission_classes = [IsAuthenticated]

    def perform_update(self, serializer):
        instance = serializer.save(
            submitted_at=now(),
            completed=True
        )
        # Optionally, calculate score here if answers are provided
        return instance



@api_view(['POST'])
@permission_classes([IsAuthenticated])
def start_test(request, test_id):
    """
    Start a test attempt for the logged-in user.
    """
    test = get_object_or_404(Test, id=test_id)

    # Check if user already has an active attempt
    existing_attempt = UserTestAttempt.objects.filter(
        user=request.user, test=test, completed=False
    ).first()

    if existing_attempt:
        attempt = existing_attempt
    else:
        attempt = UserTestAttempt.objects.create(user=request.user, test=test)

    # Get all questions for this test
    questions = test.questions.all()
    serialized_questions = QuestionSerializer(questions, many=True).data

    return Response({
        "attempt_id": attempt.id,
        "test": test.title,
        "duration_seconds": test.duration_seconds,
        "questions": serialized_questions
    })


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def submit_attempt(request, attempt_id):
    attempt = get_object_or_404(UserTestAttempt, id=attempt_id, user=request.user)
    if attempt.completed:
        return Response({"error": "Test already submitted"}, status=400)

    data = request.data.get("answers")
    if not data:
        return Response({"error": "No answers provided"}, status=400)

    attempt.answers = data
    attempt.submitted_at = timezone.now()

    results = []
    correct_count = 0

    for q_id_str, user_answer in data.items():
        try:
            question = Question.objects.get(id=int(q_id_str))
            is_correct = user_answer.upper() == question.correct_answer.upper()
            if is_correct:
                correct_count += 1
            results.append({
                "id": question.id,
                "text": question.text,
                "selected": user_answer.upper(),
                "correct": question.correct_answer.upper(),
                "is_correct": is_correct
            })
        except Question.DoesNotExist:
            continue

    attempt.score = correct_count
    attempt.completed = True
    attempt.save()

    return Response({
        "score": correct_count,
        "total": Question.objects.filter(test=attempt.test).count(),
        "results": results
    })



@api_view(['POST'])
@permission_classes([IsAuthenticated])
def submit_attempt(request, attempt_id):
    attempt = get_object_or_404(UserTestAttempt, id=attempt_id, user=request.user)
    if attempt.completed:
        return Response({"error": "Test already submitted"}, status=400)

    data = request.data.get("answers")
    if not data:
        return Response({"error": "No answers provided"}, status=400)

    attempt.answers = data
    attempt.submitted_at = timezone.now()

    correct_count = 0
    wrong_count = 0
    result_details = []

    for q_id_str, selected_option in data.items():
        try:
            question = Question.objects.get(id=int(q_id_str))
            is_correct = question.correct_answer.upper() == selected_option.upper()
            if is_correct:
                correct_count += 1
            else:
                wrong_count += 1
            result_details.append({
                "question": question.text,
                "selected": selected_option,
                "correct": question.correct_answer,
                "is_correct": is_correct
            })
        except Question.DoesNotExist:
            continue

    total_questions = attempt.test.questions.count()
    not_attempted = total_questions - (correct_count + wrong_count)

    attempt.score = correct_count
    attempt.completed = True
    attempt.save()

    return Response({
        "score": correct_count,
        "total": total_questions,
        "correct": correct_count,
        "wrong": wrong_count,
        "not_attempted": not_attempted,
        "details": result_details
    })