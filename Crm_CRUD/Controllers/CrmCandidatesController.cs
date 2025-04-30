using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Crm_CRUD.Models;

namespace Crm_CRUD.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CrmCandidatesController : ControllerBase
    {
        private readonly CrmDBContext _context;

        public CrmCandidatesController(CrmDBContext context)
        {
            _context = context;
        }

        // GET: api/CrmCandidates
        [HttpGet]
        public async Task<ActionResult<IEnumerable<CrmCandidate>>> GetCrmCandidate()
        {
            return await _context.CrmCandidate.ToListAsync();
        }

        // GET: api/CrmCandidates/55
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

        // PUT: api/CrmCandidates/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutCrmCandidate(int id, CrmCandidate crmCandidate)
        {
            if (id != crmCandidate.Id)
            {
                return BadRequest();
            }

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

        // POST: api/CrmCandidates
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<CrmCandidate>> PostCrmCandidate(CrmCandidate crmCandidate)
        {
            _context.CrmCandidate.Add(crmCandidate);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetCrmCandidate", new { id = crmCandidate.Id }, crmCandidate);
        }

        // DELETE: api/CrmCandidates/5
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
    }
}
