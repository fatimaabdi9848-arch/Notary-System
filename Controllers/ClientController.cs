using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Notary_System_API_Integration.Data;
using Notary_System_API_Integration.Models;

namespace Notary_System_API_Integration.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ClientController : ControllerBase
    {
        // GET

        [HttpGet]
        public IActionResult GetData()
        {
            ClientData data = new ClientData();

            return Ok(data.GetData());
        }

        // INSERT

        [HttpPost]
        public IActionResult InsertData(Client add)
        {
            ClientData data = new ClientData();

            data.InsertData(add);

            return Ok("Client Inserted Successfully");
        }

        // UPDATE

        [HttpPut]
        public IActionResult UpdateData(Client update)
        {
            ClientData data = new ClientData();

            int result = data.UpdateData(update);

            if (result > 0)
            {
                return Ok("Client Updated Successfully");
            }

            return NotFound("Client ID Not Found");
        }

        // DELETE

        [HttpDelete("{id}")]
        public IActionResult DeleteData(int id)
        {
            ClientData data = new ClientData();

            int result = data.DeleteData(id);

            if (result > 0)
            {
                return Ok("Client Deleted Successfully");
            }

            return NotFound("Client ID Not Found");
        }

        // SEARCH

        [HttpGet("search/{name}")]
        public IActionResult SearchClient(string name)
        {
            ClientData data = new ClientData();

            return Ok(data.SearchClient(name));
        }
    }
}
