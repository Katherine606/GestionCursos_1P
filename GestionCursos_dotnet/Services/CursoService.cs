using GestionCursos.Models;
namespace GestionCursos.Services
{
    public class CursoService
    {
        //Lista Cursos
        private readonly List<Curso> cursos = new List<Curso>
        {
            new Curso{ Id = 1, Nombre = "Desarrollo de aplicaciones Web", Docente = "María Lopez", Activo = true},
            new Curso{ Id = 2, Nombre = "Programación ASP.NET Core", Docente = "Carlos Ruiz", Activo = false},
            new Curso{ Id = 3, Nombre = "Programación Orientada a Objetos", Docente = "Molina", Activo = true}
        };

        //Obtener todos los cursos
        public List<Curso> ObtenerCursos()
        {
            return cursos;
        }

        //Obtener curso por Id
        public Curso? ObtenerCursoPorId(int id)
        {
            return cursos.FirstOrDefault(c => c.Id == id);
        }

        //Crear curso
        public Curso AgregarCurso(Curso curso)
        {
            curso.Id = cursos.Count > 0 ? cursos.Max(c => c.Id) + 1 : 1;
            cursos.Add(curso);
            return curso;
        }

        //Actualizar curso
        public Curso? ActualizarCurso(int id, Curso cursoActualizado)
        {
            var curso = ObtenerCursoPorId(id);
            if (curso == null)
            {
                return null;
            }
            curso.Nombre = cursoActualizado.Nombre;
            curso.Docente = cursoActualizado.Docente;
            curso.Activo = cursoActualizado.Activo;
        
            return curso;
        }

        //Eliminar curso
        public bool EliminarCurso(int id)
        {
            var curso = ObtenerCursoPorId(id);
            if (curso == null)
            {
                return false;
            }
            cursos.Remove(curso);
            return true;
        }
    }   
}