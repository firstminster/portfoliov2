import { useState } from "react";

const EMAIL = "chipromiseharry@gmail.com";

const RightSide = () => {
  const [copied, setCopied] = useState(false);

  // Copy the address, then let the mailto link carry on as normal.
  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. insecure context); mailto still opens.
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-end gap-4 text-textLight font-titleFont">
      <p className="w-auto h-52 text-xs rotate-90 tracking-widest text-textDark inline-flex items-center justify-center hover:text-textGreen cursor-pointer hover:-translate-y-2 transition-all duration-300">
        <a href={`mailto:${EMAIL}`} onClick={handleClick}>
          {copied ? "Email copied!" : EMAIL}
        </a>
      </p>

      <span className="w-[2px] h-32 bg-textDark inline-flex"></span>
    </div>
  );
};

export default RightSide;
