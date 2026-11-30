import { motion } from "framer-motion";
import { TiArrowForward } from "react-icons/ti";

const SalarioPay = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.1 }}
      className="w-full"
    >
      <h3 className="flex gap-1 font-medium text-xl font-titleFont">
        Frontend Engineer{" "}
        <a
          className="text-textLight hover:text-textGreen duration-300"
          href="https://www.salariopay.com/"
          target="_blank"
        >
          <span className="text-textGreen tracking-wide">@SalarioPay</span>
        </a>{" "}
      </h3>
      <p className="text-sm mt-1 font-medium text-textDark">
        January 2024 - Present
      </p>
      <ul className="text-sm mt-6 flex flex-col gap-3">
        <li className="flex gap-2 text-textDark">
          <span className="text-textGreen mt-1">
            <TiArrowForward />
          </span>
          Collaborated with the engineering team to build the automated payroll
          interface using React and TypeScript, presenting PAYE, pension and
          statutory deductions clearly for SMEs.
        </li>
        <li className="flex gap-2 text-textDark">
          <span className="text-textGreen mt-1">
            <TiArrowForward />
          </span>
          Developed onboarding flows for Salario’s free payroll product,
          reducing setup to 2 steps so SMEs could run their first payroll
          without HR expertise.
        </li>
        <li className="flex gap-2 text-textDark">
          <span className="text-textGreen mt-1">
            <TiArrowForward />
          </span>
          Built Earned Wage Access (EWA) screens, letting employees access
          earned income before payday through a secure, intuitive interface.
        </li>
        <li className="flex gap-2 text-textDark">
          <span className="text-textGreen mt-1">
            <TiArrowForward />
          </span>
          Partnered with backend engineers to deliver integrations with 10+
          tools, including QuickBooks, Zoho, Odoo and Slack.
        </li>
      </ul>
    </motion.div>
  );
};

export default SalarioPay;
