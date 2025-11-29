import React, { useState, useEffect } from "react";
import { RefreshCw } from "lucide-react";

const Captcha = ({ onChange }) => {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [answer, setAnswer] = useState("");

  const generateCaptcha = () => {
    const a = Math.floor(Math.random() * 10);
    const b = Math.floor(Math.random() * 10);
    setNum1(a);
    setNum2(b);
    onChange({ expected: a + b, value: "" });
    setAnswer("");
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleChange = (e) => {
    setAnswer(e.target.value);
    onChange({ expected: num1 + num2, value: e.target.value });
  };

  return (
    <div className="space-y-2">
      <p className="font-semibold">Captcha: {num1} + {num2} = ?</p>

      <div className="flex gap-2">
        <input
          type="number"
          value={answer}
          onChange={handleChange}
          className="border p-2 rounded w-full"
          placeholder="Enter answer"
        />

        <button
          onClick={generateCaptcha}
          className="p-2 border rounded bg-gray-100"
        >
          <RefreshCw size={18} />
        </button>
      </div>
    </div>
  );
};

export default Captcha;
