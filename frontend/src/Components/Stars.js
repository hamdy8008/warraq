import React from "react";

// props.value = the rating
// props.onChange = optional, if it exists the user can click on the stars
const Stars = (props) => {
  const { value, onChange } = props;
  const numbers = [1, 2, 3, 4, 5];

  if (!onChange) {
    return (
      <span className="stars" role="img" aria-label={`${value} out of 5`}>
        {numbers.map((n) => (
          <span key={n} className={n <= value ? "star on" : "star"}>★</span>
        ))}
      </span>
    );
  }

  return (
    <span className="stars">
      {numbers.map((n) => (
        <button
          type="button"
          key={n}
          aria-label={`${n} stars`}
          className={n <= value ? "star on" : "star"}
          onClick={() => onChange(n)}
        >
          ★
        </button>
      ))}
    </span>
  );
};

export default Stars;
