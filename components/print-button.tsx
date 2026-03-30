"use client";

import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => window.print()}
      aria-label="Print this page"
      className="print:hidden"
    >
      <Printer className="h-5 w-5" />
    </Button>
  );
}
