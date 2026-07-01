using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Notary_System_API_Integration.Data;
using Notary_System_API_Integration.Models;

namespace Notary_System_API_Integration.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class NotaryServiceController : ControllerBase
    {
        // GET

        [HttpGet]
        public IActionResult GetData()
        {
            NotaryServiceData data = new NotaryServiceData();

            return Ok(data.GetData());
        }

        // INSERT

        [HttpPost]
        public IActionResult InsertData(NotaryService add)
        {
            NotaryServiceData data = new NotaryServiceData();

            data.InsertData(add);

            return Ok("Service Inserted Successfully");
        }

        // UPDATE

        [HttpPut]
        public IActionResult UpdateData(NotaryService update)
        {
            NotaryServiceData data = new NotaryServiceData();

            int result = data.UpdateData(update);

            if (result > 0)
            {
                return Ok("Service Updated Successfully");
            }

            return NotFound("Service ID Not Found");
        }

        // DELETE

        [HttpDelete("{id}")]
        public IActionResult DeleteData(int id)
        {
            NotaryServiceData data = new NotaryServiceData();

            int result = data.DeleteData(id);

            if (result > 0)
            {
                return Ok("Service Deleted Successfully");
            }

            return NotFound("Service ID Not Found");
        }
    }
}
