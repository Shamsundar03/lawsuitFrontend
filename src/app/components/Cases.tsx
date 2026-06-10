import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

export function Cases() {

  const navigate = useNavigate();
  const [showAll, setShowAll] = useState(false);

  const cases = [
    { title: "Personal Injury", value: "personal-injury" },
    { title: "Auto Accident", value: "auto-accident" },
    { title: "Wrongful Termination", value: "wrongful-termination" },
    { title: "Discrimination", value: "discrimination" },
    { title: "Harassment", value: "harassment" },
    { title: "Medical Malpractice", value: "medical-malpractice" },
    { title: "Class Action", value: "class-action" },
    { title: "Other", value: "other" }
  ];

  const visibleCases = showAll ? cases : cases.slice(0, 5);

  const joinCase = (caseType: string) => {
    navigate("/contact", {
      state: { caseType }
    });
  };

  return (
    <div className="container py-12">

      <h1 className="text-4xl font-bold mb-8 text-center">
        Active Cases
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {visibleCases.map((item) => (
          <Card key={item.value}>
            <CardContent className="p-6">

              <h2 className="text-xl font-semibold mb-4">
                {item.title}
              </h2>

              <div className="flex gap-2">

                <Button
                  onClick={() => joinCase(item.value)}
                >
                  Join Case
                </Button>

                <Button
                  variant="outline"
                  onClick={() => navigate("/contact")}
                >
                  Contact Us
                </Button>

              </div>

            </CardContent>
          </Card>
        ))}

      </div>

      {!showAll && (
        <div className="text-center mt-8">
          <Button onClick={() => setShowAll(true)}>
            Show More
          </Button>
        </div>
      )}

    </div>
  );
}