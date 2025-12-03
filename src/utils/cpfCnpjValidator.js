exports.isValidCpfOrCnpj = (value) => {
  if (typeof value !== 'string' && typeof value !== 'number') {
    return false;
  }

  // Remove all non-digit chars
  const digits = String(value).replace(/\D/g, '');

  if (digits.length === 11) {
    return isValidCpf(digits);
  }

  if (digits.length === 14) {
    return isValidCnpj(digits);
  }

  return false;
};

const isValidCpf = (cpf) => {
  // reject repeated digits
  if (/^(\d)\1{10}$/.test(cpf)) return false;

  const toIntArray = (str) => str.split('').map((d) => parseInt(d, 10));
  const digits = toIntArray(cpf);

  let sum = 0;
  for (let i = 0; i < 9; i += 1) {
    sum += digits[i] * (10 - i);
  }
  let firstCheck = (sum * 10) % 11;
  if (firstCheck === 10) firstCheck = 0;
  if (firstCheck !== digits[9]) return false;

  sum = 0;
  for (let i = 0; i < 10; i += 1) {
    sum += digits[i] * (11 - i);
  }
  let secondCheck = (sum * 10) % 11;
  if (secondCheck === 10) secondCheck = 0;
  if (secondCheck !== digits[10]) return false;

  return true;
};

const isValidCnpj = (cnpj) => {
  // reject repeated digits
  if (/^(\d)\1{13}$/.test(cnpj)) return false;

  const toIntArray = (str) => str.split('').map((d) => parseInt(d, 10));
  const digits = toIntArray(cnpj);

  const weights1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  let sum = 0;
  for (let i = 0; i < 12; i += 1) {
    sum += digits[i] * weights1[i];
  }
  let remainder = sum % 11;
  let firstCheck = remainder < 2 ? 0 : 11 - remainder;
  if (firstCheck !== digits[12]) return false;

  const weights2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  sum = 0;
  for (let i = 0; i < 13; i += 1) {
    sum += digits[i] * weights2[i];
  }
  remainder = sum % 11;
  let secondCheck = remainder < 2 ? 0 : 11 - remainder;
  if (secondCheck !== digits[13]) return false;

  return true;
};
