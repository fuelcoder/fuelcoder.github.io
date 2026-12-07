import { nextTick, onBeforeUnmount, onMounted } from "vue";

export function useReveal(containerRef) {
  let observer = null;

  function setup() {
    const root = containerRef?.value || document;
    const elements = root.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  onMounted(async () => {
    await nextTick();
    setup();
  });

  onBeforeUnmount(() => {
    if (observer) observer.disconnect();
  });
}
