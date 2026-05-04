const DomElement = function (selector, height, width, bg, fontSize) {
    this.selector = selector;
    this.height = height;
    this.width = width;
    this.bg = bg;
    this.fontSize = fontSize;

    this.createTeg = function (text) {
        const styles = `height: ${this.height}px; width: ${this.width}px; background: ${this.bg}; font-size: ${this.fontSize}px;`;
        if (this.selector[0] === ".") {
            const div = document.createElement("div");
            div.classList.add(this.selector.slice(1));
            div.style.cssText = styles;
            div.textContent = text;
            return div;
        } else if (this.selector[0] === "#") {
            const p = document.createElement("p");
            p.id = this.selector.slice(1);
            p.style.cssText = styles;
            p.textContent = text;
            return p;
        }
    };
};

const selectorHeader = new DomElement(".header", 100, 100, "red", 20);
const body = document.querySelector(".body");
const createdElement = selectorHeader.createTeg("Я шапка");
body.append(createdElement);
