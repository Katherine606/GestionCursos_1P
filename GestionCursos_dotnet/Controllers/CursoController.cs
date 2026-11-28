using Microsoft.AspNetCore.Mvc;
using GestionCursos.Models;
using GestionCursos.Services;


namespace GestionCursos.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CursosController : ControllerBase
    {

        private readonly CursoService _cursoService;

        public CursosController(CursoService cursoService)
        {
            _cursoService = cursoService;
        }

        //Obtener todos los cursos
        [HttpGet]
        public IActionResult Get()
        {
            return Ok(_cursoService.ObtenerCursos());
        }

        //Obtener curso por Id
        [HttpGet("{id}")]
        public IActionResult ObtenerCursoPorId(int id)
        {
            var curso = _cursoService.ObtenerCursoPorId(id);

            if (curso == null)
            {
                return NotFound();
            }

            return Ok(curso);
        }

        //Crear un nuevo curso
        [HttpPost]
        public IActionResult Post([FromBody] Curso nuevoCurso)
        {
            var cursoNuevo = _cursoService.AgregarCurso(nuevoCurso);
            return Created("", cursoNuevo);
        }

        //Actualizar curso
        [HttpPut("{id}")]
        public IActionResult Put(int id, [FromBody] Curso cursoAct)
        {
             var cursoActualizado = _cursoService.ActualizarCurso(id, cursoAct);

            if (cursoActualizado == null)
            {
                return NotFound();
            }
            
            return Ok(cursoActualizado);
        }

        //Eliminar curso
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var eliminado = _cursoService.EliminarCurso(id);
            if (!eliminado)
            {
                return NotFound();
            }

            return Ok(new { mensaje = "Curso eliminado correctamente" });
        }
    }
}