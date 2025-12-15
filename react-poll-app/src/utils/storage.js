export const savePolls = (polls) => {
  localStorage.setItem("polls", JSON.stringify(polls));
};

export const loadPolls = () => {
  const data = localStorage.getItem("polls");
  return data ? JSON.parse(data) : [];
};
