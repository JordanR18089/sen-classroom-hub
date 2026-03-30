export function Footer() {
  return (
    <footer className="border-t bg-muted/40 py-6 mt-auto print:hidden">
      <div className="mx-auto max-w-6xl px-4 text-center text-sm text-muted-foreground">
        <p className="font-medium mb-1">Disclaimer</p>
        <p>
          SEN Classroom Hub is a reference tool for teachers. It does not
          replace professional medical advice, formal SEN assessment, or
          individual education plans. Always consult your SENCo, school nurse, or
          relevant professionals for student-specific guidance. Emergency
          protocols should be adapted to your school&apos;s policies and the
          individual student&apos;s care plan.
        </p>
        <p className="mt-2 text-xs">
          &copy; {new Date().getFullYear()} SEN Classroom Hub. Built for
          teachers, by teachers.
        </p>
      </div>
    </footer>
  );
}
