import { setPixel } from './helper';
import './style.css'

const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
const resize = () => {
    const dpr = window.devicePixelRatio || 1;

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
};

window.addEventListener('resize', resize);
resize();
const app = document.querySelector<HTMLDivElement>('#app')!;
app.appendChild(canvas);

// toolbar
const toolBar = document.createElement('div');
toolBar.classList.add('toolBar');
toolBar.textContent = 'y=';

const functionForm = document.createElement('form');
const functionInput = document.createElement('input');
functionForm.style.display = 'inline';
functionForm.appendChild(functionInput);
toolBar.appendChild(functionForm);

const functionsList = document.createElement('ul');
toolBar.appendChild(functionsList);

app.appendChild(toolBar);

const functions: Record<string, string> = {};

const drawFunction = (func: string) => {
    const image = ctx.getImageData(0, 0, canvas.width, canvas.height,);
    try {
        const fn = new Function("x", `return ${func};`);
        for (let x = -canvas.width / 2; x < canvas.width / 2; x++) {
            const canvasX = Math.round(x + canvas.width / 2);
            const canvasY = Math.round(canvas.height / 2 - fn(x));

            setPixel(image.data, canvas.width, canvasX, canvasY, 0, 0, 0, 255);
        }
        ctx.putImageData(image, 0, 0);
    } catch (e: unknown) {
        alert(e);
        throw e;
    }
}

functionForm.addEventListener('submit', (e) => {
    const func = functionInput.value;
    drawFunction(func);
    const id = crypto.randomUUID();
    functions[id] = func;
    updateState();

    e.preventDefault();
});

const updateState = () => {
    functionsList.textContent = '';
    for (const id of Object.keys(functions)) {
        const functionLi = document.createElement('li');
        functionLi.textContent = functions[id];
        functionLi.addEventListener('click', () => {
            delete functions[id];
            draw();
            updateState();
        });
        functionsList.appendChild(functionLi);
    }
}

const draw = () => {
    const dpr = window.devicePixelRatio || 1;
    ctx.clearRect(0, 0,
        canvas.width / dpr,
        canvas.height / dpr);
    for (const id of Object.keys(functions)) {
        drawFunction(functions[id]);
    }
}

const mainLoop = () => {
    requestAnimationFrame(mainLoop);
}
requestAnimationFrame(mainLoop);
