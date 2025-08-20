import React from 'react';

export default function Home() {


  //Listados
  const productos = [{ "id": 1, "nombre": "Mouse", "precio": "$25", "categoria": { "id": 1, "nombre": "Periferico" } },
  { "id": 2, "nombre": "Teclado", "precio": "$60", "categoria": { "id": 2, "nombre": "Periferico" }},
  { "id": 3, "nombre": "Monitor", "precio": "$100", "categoria": { "id": 1, "nombre": "Periferico" } },
  { "id": 4, "nombre": "Mousepad", "precio": "$40", "categoria": { "id": 1, "nombre": "Accesorio" } },
  { "id": 5, "nombre": "Audifonos", "precio": "$70", "categoria": { "id": 3, "nombre": "Periferico" } }];

  const usuarios = [
    { id: 1, nombre: "Juan", direccion: { calle: "Carrera 7", ciudad: "Bogotá", pais: "Colombia"} },
    { id: 2, nombre: "Luis", direccion: { calle: "Calle 72", ciudad: "Barranquilla", pais: "Colombia" } },
    { id: 3, nombre: "Carlos", direccion: { calle: "Avenida Las Palmas", ciudad: "Medellín", pais: "Colombia"} },
    { id: 4, nombre: "John", direccion: { calle: "Calle 10", ciudad: "Cali", pais: "Colombia"}},
    { id: 5, nombre: "Pedro", direccion: { calle: "Calle de la Ronda", ciudad: "Cartagena", pais:"Colombia" } },
  ];

  const cursos = [
  { id: 1, nombre: "React", modulos: [{ nombre: "Componentes" }, { nombre: "Hooks" }] },
  { id: 2, nombre: "Next.js", modulos: [{ nombre: "SSR" }, { nombre: "Static Props" }] },
  { id: 3, nombre: "Node.js", modulos: [{ nombre: "Express" }, { nombre: "Middlewares" }]
  },
  { id: 4, nombre: "Django", modulos: [{ nombre: "Modelos" }, { nombre: "Templates" }] },
  { id: 5, nombre: "Flutter", modulos: [{ nombre: "Widgets" }, { nombre: "StateManagement" }] },
  ];

  const pedidos = [
  { id: 1, cliente: "Ana", productos: [{ nombre: "Camiseta", cantidad: 2 }, { nombre: "Gorra", cantidad: 1 }] },
  { id: 2, cliente: "Luis", productos: [{ nombre: "Zapatos", cantidad: 1 }, { nombre: "Bolso", cantidad: 2 }] },
  { id: 3, cliente: "Marta", productos: [{ nombre: "Pantalón", cantidad: 3 }] },
  { id: 4, cliente: "John", productos: [{ nombre: "Sudadera", cantidad: 1 }, { nombre: "Gorra", cantidad: 2 }] },
  { id: 5, cliente: "Pedro", productos: [{ nombre: "Camiseta", cantidad: 5 }] },
  ];

  const blogs = [
{
id: 1,
titulo: "Aprendiendo React",
autor: { nombre: "Ana", pais: "Colombia" },
categorias: ["JavaScript", "Frontend"],
comentarios: [
{
usuario: "Luis",
texto: "Muy útil",
respuestas: [
{
usuario: "Marta",
texto: "Totalmente de acuerdo",
reacciones: [
{ tipo: "like", usuario: { nombre: "Pedro", rol: "Estudiante" } },
{ tipo: "love", usuario: { nombre: "John", rol: "Desarrollador" } }
]
}
]
}
]
},
{
id: 2,
titulo: "Next.js SSR",
autor: { nombre: "Luis", pais: "México" },
categorias: ["JavaScript", "SSR"],
comentarios: [
{
usuario: "Marta",
texto: "Interesante",
respuestas: [
{
usuario: "Ana",
texto: "Lo probaré",
reacciones: [
{ tipo: "like", usuario: { nombre: "Luis", rol: "Frontend Dev" } }
]
}
]
}
]
},
{
id: 3,
titulo: "Node.js API",
autor: { nombre: "John", pais: "USA" },
categorias: ["Backend", "API"],
comentarios: [
{
usuario: "Pedro",
texto: "Me sirvió mucho",
respuestas: [
{
usuario: "Luis",
texto: "Gracias por compartir",
reacciones: [
{ tipo: "clap", usuario: { nombre: "Ana", rol: "Fullstack Dev" } }
]
}
]
}
]
},
{
id: 4,
titulo: "Django ORM",
autor: { nombre: "Marta", pais: "España" },
categorias: ["Backend", "Python"],
comentarios: [
{
usuario: "Ana",
texto: "Claro y conciso",
respuestas: [
{
usuario: "John",
texto: "Lo usaré en mi proyecto",
reacciones: [
{ tipo: "like", usuario: { nombre: "Luis", rol: "Backend Dev" } }
]
}
]
}
]
},
{
id: 5,
titulo: "Flutter Widgets",
autor: { nombre: "Pedro", pais: "Portugal" },
categorias: ["Mobile", "UI"],
comentarios: [
{
usuario: "Luis",
texto: "Genial explicación",
respuestas: [
{
usuario: "Marta",
texto: "Muy claro todo",
reacciones: [
{ tipo: "love", usuario: { nombre: "Ana", rol: "UI Designer" } }
]
}
]
}
]
}
];

  return (
    // Contenedor para realizar el llamado de las listas
    <div>
    
      <section className="section productos-section">
        <h2>Productos</h2>
        {productos.map((producto,i) => (
          <div key={i} className="item-card producto-card">
            <p><strong>ID:</strong> {producto.id}</p>
            <p><strong>Nombre:</strong> {producto.nombre}</p>
            <p><strong>Precio:</strong> {producto.precio}</p>
            <p><strong>Categoría:</strong> {producto.categoria.nombre}</p>
          </div>
        ))}
      </section>

      
      <hr className="divider" />

     
      <section className="section usuarios-section">
        <h2>Usuarios</h2>
        {usuarios.map((usuario,i) => (
          <div key={i} className="item-card usuario-card">
            <p><strong>ID:</strong> {usuario.id}</p>
            <p><strong>Nombre:</strong> {usuario.nombre}</p>
            <p><strong>Dirección:</strong> {usuario.direccion.calle}, {usuario.direccion.ciudad}, {usuario.direccion.pais}</p>
          </div>
        ))}
      </section>

      
      <hr className="divider" />

      <section className="section cursos-section">
        <h2>Cursos</h2>
        {cursos.map((curso,i) => (
          <div key={i} className="item-card curso-card">
            <h3>{curso.nombre}</h3>
            <h4>Módulos:</h4>
            <ul>
              {curso.modulos.map((modulo, index) => (
                <li key={index}>{modulo.nombre}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

    
      <hr className="divider" />

      
      <section className="section pedidos-section">
        <h2>Pedidos</h2>
        {pedidos.map((pedido,i) => (
          <div key={i} className="item-card pedido-card">
            <h3>Pedido ID: {pedido.id} - Cliente: {pedido.cliente}</h3>
            <h4>Productos:</h4>
            <ul>
              {pedido.productos.map((producto, index) => (
                <li key={index}>{producto.nombre} - Cantidad: {producto.cantidad}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

        <hr className="divider" />

        <section className="section blogs-section">
          <h2>blogs</h2>
          {blogs.map((blogs,i)=>(
            <div key={i} className="item-card blogs-card">
            <h3>Libro ID: {blogs.id} {blogs.titulo} <h1>Autor: {blogs.autor.nombre}</h1><h1>Pais: {blogs.autor.pais}</h1><h1>Categorias: {blogs.categorias.join(', ')}</h1></h3>
            <h4>comentarios:</h4>
            <ul>
              {blogs.comentarios.map((coment, i) => (
                <div>
                <li key={i}>{coment.usuario} - Comentario: {coment.texto}</li>
               -- Respuestas
                {coment.respuestas.map((resp,i)=>(
                <li key={i}>{resp.usuario} - Comentario: {resp.texto}</li>
              
              ))}  
              </div>
              ))}
              


            </ul>
          </div>
          ))}

        </section>

    </div>
  );
}