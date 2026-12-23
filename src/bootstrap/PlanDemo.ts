/** Ephemeral landing example. No workspace session or persistence. */
export function bindPlanDemo(root: HTMLElement): () => void {
  const area = root.querySelector<HTMLElement>('.plan-demo');
  const node = root.querySelector<HTMLElement>('.goal-position');
  const goal = root.querySelector<HTMLButtonElement>('.demo-goal');
  const output = root.querySelector('output');
  if (!area || !node || !goal || !output) return () => {};
  const paths = area.querySelectorAll('path:not(.hint path)');
  const groups = area.querySelectorAll('fieldset');
  const tasks = Array.from(area.querySelectorAll('input'));
  const controller = new AbortController();
  const options = { signal: controller.signal };
  let drag: { id: number; x: number; y: number } | null = null;
  function draw() {
    if (!area || !node || !area.clientWidth) return;
    const box = area.getBoundingClientRect();
    const from = node.getBoundingClientRect();
    const x = from.right - box.left,
      y = from.top + from.height / 2 - box.top;
    groups.forEach((g, i) => {
      const dest = g.getBoundingClientRect();
      const end = dest.left - box.left,
        cy = dest.top + dest.height / 2 - box.top;
      const mid = (end + x) / 2;
      paths[i]?.setAttribute(
        'd',
        `M${x} ${y} C${mid} ${y} ${mid} ${cy} ${end} ${cy}`
      );
    });
  }
  const move = (x: number, y: number) => {
    const limit =
      groups[0].getBoundingClientRect().left -
      area.getBoundingClientRect().left -
      node.offsetWidth -
      12;
    node.style.left = Math.max(0, Math.min(limit, x)) + 'px';
    node.style.top =
      Math.max(
        node.offsetHeight / 2,
        Math.min(area.clientHeight - node.offsetHeight / 2, y)
      ) + 'px';
    node.querySelector('span')?.setAttribute('hidden', '');
    draw();
  };
  const home = () => {
    drag = null;
    node.style.left = node.style.top = '';
    node.querySelector('span')?.removeAttribute('hidden');
    draw();
  };
  goal.addEventListener(
    'pointerdown',
    (e) => {
      if (e.button !== 0 || drag) return;
      goal.setPointerCapture(e.pointerId);
      drag = {
        id: e.pointerId,
        x: e.clientX - node.offsetLeft,
        y: e.clientY - node.offsetTop,
      };
    },
    options
  );
  goal.addEventListener(
    'pointermove',
    (e) => {
      if (drag?.id === e.pointerId)
        move(e.clientX - drag.x, e.clientY - drag.y);
    },
    options
  );
  goal.addEventListener(
    'lostpointercapture',
    () => {
      drag = null;
    },
    options
  );
  goal.addEventListener(
    'keydown',
    (e) => {
      const directions: Record<string, [number, number]> = {
        ArrowUp: [0, -12],
        ArrowDown: [0, 12],
        ArrowLeft: [-12, 0],
        ArrowRight: [12, 0],
      };
      const delta = directions[e.key];
      if (!delta) return;
      e.preventDefault();
      move(node.offsetLeft + delta[0], node.offsetTop + delta[1]);
    },
    options
  );
  const count = () => {
    output.value = `${tasks.filter((task) => task.checked).length} of ${tasks.length} done`;
  };
  area.addEventListener('change', count, options);
  root.querySelector('.reset-demo')?.addEventListener(
    'click',
    () => {
      tasks.forEach((task) => {
        task.checked = task.defaultChecked;
      });
      count();
      home();
    },
    options
  );
  const observer = new ResizeObserver(home);
  observer.observe(area);
  count();
  draw();
  return () => {
    observer.disconnect();
    controller.abort();
  };
}
