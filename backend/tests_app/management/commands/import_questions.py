import csv
from django.core.management.base import BaseCommand
from tests_app.models import Test, Question

class Command(BaseCommand):
    help = "Import questions from CSV"

    def add_arguments(self, parser):
        parser.add_argument("csv_file", type=str)

    def handle(self, *args, **kwargs):
        csv_file = kwargs["csv_file"]

        with open(csv_file, newline='', encoding='utf-8') as f:
            reader = csv.DictReader(f)
            for row in reader:
                try:
                    test = Test.objects.get(id=row["test_id"])
                    Question.objects.create(
                        test=test,
                        text=row["text"],
                        option_a=row["option_a"],
                        option_b=row["option_b"],
                        option_c=row["option_c"],
                        option_d=row["option_d"],
                        correct_answer=row["correct_answer"]
                    )
                except Test.DoesNotExist:
                    self.stdout.write(self.style.ERROR(f"Test ID {row['test_id']} not found."))
                    continue

        self.stdout.write(self.style.SUCCESS("Questions imported successfully!"))
