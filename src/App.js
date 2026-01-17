import { useState } from "react";
import styles from "./App.module.css";

export const App = () => {
	const buttonsCalc = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "+", "-", "=", "C"];

	const [operand1, getOperand1] = useState("");
	const [operator, getOperator] = useState("");
	const [operand2, getOperand2] = useState("");
	const [color, setColor] = useState(false);

	const mathObj = {
		"+": (a, b) => a + b,
		"-": (a, b) => a - b,
	};

	const click = (event) => {
		if (!isNaN(Number(event.target.id)) && operator === "") {
			getOperand1(operand1 + event.target.id);
		}

		if (event.target.id === "+" || event.target.id === "-") {
			getOperator(event.target.id);
			setColor(false);
		}
		if (!isNaN(Number(event.target.id)) && operator !== "") {
			getOperand2(operand2 + event.target.id);
		}
		if (event.target.id === "=") {
			if (operator === "+") {
				const resultSum = mathObj["+"](Number(operand1), Number(operand2));
				getOperand1(resultSum);
				getOperand2("");
				getOperator("");
				setColor(true);
			}
			if (operator === "-") {
				const resultDifference = mathObj["-"](Number(operand1), Number(operand2));
				getOperand1(resultDifference);
				getOperand2("");
				getOperator("");
				setColor(true);
			}
		}
		if (event.target.id === "C") {
			getOperand1("");
			getOperand2("");
			getOperator("");
			setColor(false);
		}
	};

	return (
		<>
			<div className={styles.wrapper}>
				<div id="calc" className={`${styles.calc} ${color ? styles.green : ""}`}>
					{operand1}
					{operator}
					{operand2}
				</div>
				{buttonsCalc.map((btn) => {
					return (
						<button className={styles.buttonCalc} id={btn} onClick={click}>
							{btn}
						</button>
					);
				})}
				;
			</div>
		</>
	);
};
