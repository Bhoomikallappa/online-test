from django.urls import path
from .views import TopicList, QuestionListByTopic, TestDetail, start_test, submit_attempt
from .views import UserTestAttemptListCreate, UserTestAttemptSubmit
urlpatterns = [
    path("topics/", TopicList.as_view(), name="topic-list"),
    path("questions/<int:topic_id>/", QuestionListByTopic.as_view(), name="question-list"),
    path("test/<int:pk>/", TestDetail.as_view(), name="test-detail"),
    path("start-test/<int:test_id>/", start_test, name="start-test"),
    path("submit-attempt/<int:attempt_id>/", submit_attempt, name="submit-attempt"),
     path("attempts/", UserTestAttemptListCreate.as_view(), name="user-attempts"),
    path("submit-attempt/<int:attempt_id>/", submit_attempt, name="submit-attempt"),
path("attempts/<int:pk>/submit/", UserTestAttemptSubmit.as_view(), name="submit-attempt"),

]
