import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Scale, Activity, Heart, TrendingUp } from "lucide-react";

const Index = () => {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height) / 100; // تحويل من سم إلى متر

    if (weightNum > 0 && heightNum > 0) {
      const bmiValue = weightNum / (heightNum * heightNum);
      setBmi(Math.round(bmiValue * 10) / 10);

      if (bmiValue < 18.5) {
        setCategory("نقص في الوزن");
      } else if (bmiValue < 25) {
        setCategory("وزن طبيعي");
      } else if (bmiValue < 30) {
        setCategory("زيادة في الوزن");
      } else {
        setCategory("سمنة");
      }
    }
  };

  const getBmiColor = () => {
    if (!bmi) return "bg-muted";
    if (bmi < 18.5) return "bg-blue-500";
    if (bmi < 25) return "bg-green-500";
    if (bmi < 30) return "bg-yellow-500";
    return "bg-red-500";
  };

  const reset = () => {
    setWeight("");
    setHeight("");
    setBmi(null);
    setCategory("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-secondary/20" dir="rtl">
      {/* Header */}
      <header className="py-8 px-4">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <Scale className="w-10 h-10 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              حاسبة كتلة الجسم
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            اكتشف مؤشر كتلة جسمك واحصل على فهم أفضل لصحتك
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 pb-16">
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Calculator Card */}
          <Card className="shadow-xl border-0 bg-card/80 backdrop-blur">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl flex items-center gap-2">
                <Activity className="w-6 h-6 text-primary" />
                أدخل بياناتك
              </CardTitle>
              <CardDescription>
                أدخل وزنك وطولك لحساب مؤشر كتلة الجسم
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="weight" className="text-base">الوزن (كيلوغرام)</Label>
                <Input
                  id="weight"
                  type="number"
                  placeholder="مثال: 70"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="text-lg h-12"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="height" className="text-base">الطول (سنتيمتر)</Label>
                <Input
                  id="height"
                  type="number"
                  placeholder="مثال: 175"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="text-lg h-12"
                />
              </div>
              <div className="flex gap-3">
                <Button onClick={calculateBMI} className="flex-1 h-12 text-lg">
                  احسب الآن
                </Button>
                <Button onClick={reset} variant="outline" className="h-12">
                  إعادة
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Result Card */}
          <Card className="shadow-xl border-0 bg-card/80 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Heart className="w-6 h-6 text-primary" />
                النتيجة
              </CardTitle>
            </CardHeader>
            <CardContent>
              {bmi ? (
                <div className="text-center space-y-6">
                  <div className={`inline-flex items-center justify-center w-32 h-32 rounded-full ${getBmiColor()} text-white`}>
                    <span className="text-4xl font-bold">{bmi}</span>
                  </div>
                  <div>
                    <p className="text-2xl font-semibold text-foreground">{category}</p>
                    <p className="text-muted-foreground mt-2">مؤشر كتلة الجسم الخاص بك</p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Scale className="w-16 h-16 mx-auto mb-4 opacity-30" />
                  <p>أدخل بياناتك لمعرفة مؤشر كتلة جسمك</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* BMI Categories */}
        <Card className="mt-8 max-w-4xl mx-auto shadow-xl border-0 bg-card/80 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              تصنيفات مؤشر كتلة الجسم
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20 text-center">
                <div className="w-4 h-4 rounded-full bg-blue-500 mx-auto mb-2"></div>
                <p className="font-medium">نقص في الوزن</p>
                <p className="text-sm text-muted-foreground">أقل من 18.5</p>
              </div>
              <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-center">
                <div className="w-4 h-4 rounded-full bg-green-500 mx-auto mb-2"></div>
                <p className="font-medium">وزن طبيعي</p>
                <p className="text-sm text-muted-foreground">18.5 - 24.9</p>
              </div>
              <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20 text-center">
                <div className="w-4 h-4 rounded-full bg-yellow-500 mx-auto mb-2"></div>
                <p className="font-medium">زيادة في الوزن</p>
                <p className="text-sm text-muted-foreground">25 - 29.9</p>
              </div>
              <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-center">
                <div className="w-4 h-4 rounded-full bg-red-500 mx-auto mb-2"></div>
                <p className="font-medium">سمنة</p>
                <p className="text-sm text-muted-foreground">30 أو أكثر</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Index;
