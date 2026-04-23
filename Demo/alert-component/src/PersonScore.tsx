import { useEffect, useReducer, useRef, useMemo, useCallback } from "react";
import { getPerson } from "./getPerson";
import { Reset } from "./Reset";

type State = {
  name: string | undefined;
  score: number;
  loading: boolean;
};

type Action =
  | { type: "init"; name: string }
  | { type: "add" }
  | { type: "subtract" }
  | { type: "reset" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "init":
      return { name: action.name, score: 0, loading: false };
    case "add":
      return { ...state, score: state.score + 1 };
    case "subtract":
      return { ...state, score: state.score - 1 };
    case "reset":
      return { ...state, score: 0 };
    default:
      return state;
  }
}

function calculate() {
  console.log("calculating...");
  let sum = 0;
  for (let i = 1; i < 10000; i++) {
    sum += 1;
  }
  return sum;
}

export function PersonScore() {
  const [{ name, score, loading }, dispatch] = useReducer(reducer, {
    name: undefined,
    score: 0,
    loading: true,
  });

  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    getPerson().then(({ name }) => {
      dispatch({ type: "init", name: name });
      console.log("1:", name);
    });
  }, []);

  useEffect(() => {
    if (!loading) {
      buttonRef.current?.focus();
    }
  }, [loading]);

  const expensiveCalculation = useMemo(() => calculate(), []);

  const subtractHandler = () => {
    dispatch({ type: "subtract" });
  };

  const handleReset = useCallback(() => dispatch({ type: "reset" }), []);

  if (loading) return <>Loading...</>;

  return (
    <div>
      <h3>
        <p>{expensiveCalculation}</p>
        {name}, {score}
      </h3>
      <button
        type="button"
        onClick={() => {
          dispatch({ type: "add" });
        }}
      >
        Add
      </button>
      <button type="button" onClick={subtractHandler}>
        Subtract
      </button>
      <Reset onClick={handleReset} />
    </div>
  );
}
