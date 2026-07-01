using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Notary_System_API_Integration.Data;
using Notary_System_API_Integration.Models;


namespace Notary_System_API_Integration.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DocumentController : ControllerBase
    {
        // GET

        [HttpGet]
        public IActionResult GetData()
        {
            DocumentData data = new DocumentData();

            return Ok(data.GetData());
        }

        // INSERT

        [HttpPost]
        public IActionResult InsertData(Document add)
        {
            DocumentData data = new DocumentData();

            data.InsertData(add);

            return Ok("Document Inserted Successfully");
        }

        // UPDATE

        [HttpPut]
        public IActionResult UpdateData(Document update)
        {
            DocumentData data = new DocumentData();

            int result = data.UpdateData(update);

            if (result > 0)
            {
                return Ok("Document Updated Successfully");
            }

            return NotFound("Document ID Not Found");
        }

        // DELETE

        [HttpDelete("{id}")]
        public IActionResult DeleteData(int id)
        {
            DocumentData data = new DocumentData();

            int result = data.DeleteData(id);

            if (result > 0)
            {
                return Ok("Document Deleted Successfully");
            }

            return NotFound("Document ID Not Found");
        }
    }
}
