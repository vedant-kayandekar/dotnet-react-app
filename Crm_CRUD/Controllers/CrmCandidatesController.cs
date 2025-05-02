using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Crm_CRUD.Models;
using Microsoft.Extensions.Hosting;
using System.IO;

namespace Crm_CRUD.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CrmCandidatesController : ControllerBase
    {
        private readonly CrmDBContext _context;
        private readonly IWebHostEnvironment _hostEnvironment;

        public CrmCandidatesController(CrmDBContext context, IWebHostEnvironment hostEnvironment)
        {
            _context = context;
            _hostEnvironment = hostEnvironment;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<CrmCandidate>>> GetCrmCandidate()
        {
            return await _context.CrmCandidate
                .Select(x => new CrmCandidate
                {
                    Id = x.Id,
                    FirstName = x.FirstName,
                    Age = x.Age,
                    Email = x.Email,
                    Phone = x.Phone,
                    Address = x.Address,
                    City = x.City,
                    State = x.State,
                    Zipcode = x.Zipcode,
                    CreatedAt = x.CreatedAt,
                    ImageName = x.ImageName,
                    ImageSrc = String.IsNullOrEmpty(x.ImageName)
                        ? null
                        : $"{Request.Scheme}://{Request.Host}/Images/{x.ImageName}"
                })
                .ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<CrmCandidate>> GetCrmCandidate(int id)
        {
            var crmCandidate = await _context.CrmCandidate.FindAsync(id);

            if (crmCandidate == null)
            {
                return NotFound();
            }

            return crmCandidate;
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutCrmCandidate(int id, [FromForm] CrmCandidate crmCandidate)
        {
            if (id != crmCandidate.Id)
            {
                return BadRequest();
            }

            // ✅ Check if candidate exists
            var existingCandidate = await _context.CrmCandidate.AsNoTracking().FirstOrDefaultAsync(x => x.Id == id);
            if (existingCandidate == null)
            {
                return NotFound();
            }

            // ✅ Replace image if new image is uploaded
            if (crmCandidate.ImageFile != null)
            {
                // Delete old image from server
                if (!string.IsNullOrEmpty(existingCandidate.ImageName))
                {
                    DeleteImage(existingCandidate.ImageName);
                }

                // Save new image
                crmCandidate.ImageName = await SaveImage(crmCandidate.ImageFile);
            }
            else
            {
                // If image not updated, retain the old image name
                crmCandidate.ImageName = existingCandidate.ImageName;
            }

            // ✅ Ensure entity is tracked correctly
            _context.Entry(crmCandidate).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!CrmCandidateExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        [HttpPost]
        public async Task<ActionResult<CrmCandidate>> PostCrmCandidate([FromForm] CrmCandidate crmCandidate)
        {
            crmCandidate.ImageName = await SaveImage(crmCandidate.ImageFile);
            _context.CrmCandidate.Add(crmCandidate);
            await _context.SaveChangesAsync();

            return StatusCode(201);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCrmCandidate(int id)
        {
            var crmCandidate = await _context.CrmCandidate.FindAsync(id);
            if (crmCandidate == null)
            {
                return NotFound();
            }

            _context.CrmCandidate.Remove(crmCandidate);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool CrmCandidateExists(int id)
        {
            return _context.CrmCandidate.Any(e => e.Id == id);
        }

        [NonAction]
        public async Task<string> SaveImage(IFormFile imageFile)
        {
            string imageName = new string(Path.GetFileNameWithoutExtension(imageFile.FileName).Take(10).ToArray()).Replace(' ', '-');
            imageName += DateTime.Now.ToString("yymmssfff") + Path.GetExtension(imageFile.FileName);

            // Ensure the directory exists
            var directoryPath = Path.Combine(_hostEnvironment.ContentRootPath, "Images");
            if (!Directory.Exists(directoryPath))
            {
                Directory.CreateDirectory(directoryPath);
            }

            var imagePath = Path.Combine(directoryPath, imageName);
            using (var stream = new FileStream(imagePath, FileMode.Create))
            {
                await imageFile.CopyToAsync(stream);
            }

            return imageName;
        }

        [NonAction]
        public void DeleteImage(string imageName)
        {
            if (string.IsNullOrEmpty(imageName))
            {
                return;
            }

            var imagePath = Path.Combine(_hostEnvironment.ContentRootPath, "Images", imageName);
            if (System.IO.File.Exists(imagePath))
            {
                try
                {
                    System.IO.File.Delete(imagePath);
                    Console.WriteLine($"Successfully deleted image: {imageName}");
                }
                catch (Exception ex)
                {
                    Console.Error.WriteLine($"Error deleting image: {imageName}. Error: {ex.Message}");
                }
            }
            else
            {
                Console.WriteLine($"Image not found: {imageName}");
            }
        }
    }
}
