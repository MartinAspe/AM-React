function Login() {
  return (
    <main style={{ padding: "1rem" }}>
      <h2>Iniciar Sesión</h2>
      <form>
        <div>
          <label>Email: </label>
          <input type="email" placeholder="usuario@ejemplo.com" />
        </div>
        <div>
          <label>Contraseña: </label>
          <input type="password" placeholder="********" />
        </div>
        <button type="submit">Entrar</button>
      </form>
    </main>
  );
}

export default Login;