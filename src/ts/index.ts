import { Pizza, PizzaProps } from "./models/Pizza";

function createPizzaTemplate(pizza: PizzaProps): string {
  return `
        <div class="pizza">
            <h2>${pizza.title}</h2>
            <p class="toppings">${pizza.toppings.join(", ")}</p>
            <p>${pizza.description}</p>
            <span>$${pizza.price}</span>
        </div>
    `;
}

function renderTemplates(templates: string[], parent: Element): void {
  // This creates a standard HTML <template> element in memory. A <template> is unique because it holds HTML content that is not rendered immediately. It acts as a lightweight container (specifically, it contains a DocumentFragment).
  const templateElement = document.createElement("template");

  // It iterates through the templates array (which contains strings like <div>...</div>) and concatenates them into the template's innerHTML. This forces the browser to parse those strings into actual DOM nodes, but they remain stored safely inside the template, off the visible page.
  templates.forEach((t) => (templateElement.innerHTML += t));

  // Moves the content of the template into the parent element (the actual container on your webpage).
  parent.append(templateElement.content);
}

document.addEventListener("DOMContentLoaded", async () => {
  // load the pizza data
  const pizzas = await Pizza.loadAll();

  // create template string for each pizza
  const pizzaTemplates = pizzas.map(createPizzaTemplate);

  // render pizza templates to DOM
  const rootElement = document.querySelector(".root");

  if (rootElement) {
    renderTemplates(pizzaTemplates, rootElement);
  }
});
