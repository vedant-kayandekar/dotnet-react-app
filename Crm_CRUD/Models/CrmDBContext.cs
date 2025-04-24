using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace Crm_CRUD.Models
{
	public class CrmDBContext:DbContext

	{
		public CrmDBContext(DbContextOptions<CrmDBContext> options): base(options)
		{

		}

		public DbSet<CrmCandidate> CrmCandidate { get; set; }
	}
}