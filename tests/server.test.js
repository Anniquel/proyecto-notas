const server = require('../src/server');

let base;

beforeAll((done) => {
  server.listen(0, () => {
    base = `http://localhost:${server.address().port}`;
    done();
  });
});

afterAll((done) => {
  server.closeAllConnections();
  server.close(done);
});

describe("servidor HTTP", () => {
  test('la raíz devuelve el mensaje en JSON', async () => {
    const res = await fetch(base);
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toBe('application/json');
    expect(await res.json()).toEqual({ mensaje: 'API de notas CESA7000' });
  });

  test("GET /media calcula la media y si está aprobada", async () => {
    const res = await fetch(`${base}/media?notas=5,7,9`);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ media: 7, aprobado: true });
  });

  test("GET /media con media suspensa", async () => {
    const res = await fetch(`${base}/media?notas=2,3.5`);
    expect(await res.json()).toEqual({ media: 2.75, aprobado: false });
  });

  test("GET /media sin notas devuelve 400", async () => {
    const res = await fetch(`${base}/media`);
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: 'Hace falta al menos una nota' });
  });

  test("GET /media con texto no numérico devuelve 400", async () => {
    const res = await fetch(`${base}/media?notas=5,abc`);
    expect(res.status).toBe(400);
  });

  test("GET /media con una nota fuera de rango devuelve 400", async () => {
    const res = await fetch(`${base}/media?notas=5,11`);
    expect(res.status).toBe(400);
  });

  test("GET /calificacion devuelve la calificación", async () => {
    const res = await fetch(`${base}/calificacion?nota=7.5`);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ nota: 7.5, calificacion: 'Notable' });
  });

  test("GET /calificacion sin parámetro devuelve 400", async () => {
    const res = await fetch(`${base}/calificacion`);
    expect(res.status).toBe(400);
  });

  test("GET /calificacion con nota negativa devuelve 400", async () => {
    const res = await fetch(`${base}/calificacion?nota=-3`);
    expect(res.status).toBe(400);
  });

  test("una ruta desconocida devuelve 404", async () => {
    const res = await fetch(`${base}/no-existe`);
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: 'Ruta no encontrada' });
  });

  test("un método distinto de GET devuelve 405", async () => {
    const res = await fetch(base, { method: 'POST' });
    expect(res.status).toBe(405);
  });
});
