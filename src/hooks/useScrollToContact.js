export const useScrollToContact = () => {
  return () => {
    const footer = document.getElementById("contact-me");
    if (!footer) return;

    const y = footer.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  };
};