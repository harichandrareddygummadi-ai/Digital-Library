export const getResources = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          title: "React Engineering",
          author: "John Smith",
          category: "Frontend"
        },
        {
          id: 2,
          title: "JavaScript Mastery",
          author: "David Lee",
          category: "Programming"
        },
        {
          id: 3,
          title: "System Design",
          author: "Alex Brown",
          category: "Architecture"
        }
      ]);
    }, 1500);
  });
};