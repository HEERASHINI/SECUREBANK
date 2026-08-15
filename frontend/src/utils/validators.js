export const validateEmail = (
  email
) => {

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    .test(email);
};


export const validatePassword = (
  password
) => {

  return password.length >= 8;
};


export const validateAmount = (
  amount
) => {

  return (
    Number(amount) > 0
  );
};