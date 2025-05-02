using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Crm_CRUD.Models
{
	public class CrmCandidate
	{
		[Key]
		public int Id { get; set; }

		[Column(TypeName = "nvarchar(100)")]
		public string FirstName { get; set; }

		public int Age { get; set; }

		[Column(TypeName = "nvarchar(100)")]
		public string Email { get; set; }

		[Column(TypeName = "nvarchar(15)")]
		public string Phone { get; set; }

		[Column(TypeName = "nvarchar(100)")]
		public string Address { get; set; }

		[Column(TypeName = "nvarchar(50)")]
		public string City { get; set; }

		[Column(TypeName = "nvarchar(20)")]
		public string State { get; set; }

		[Column(TypeName = "nvarchar(20)")]
		public string Zipcode { get; set; }

		public DateTime CreatedAt { get; set; } = DateTime.Now;

		[Column(TypeName = "nvarchar(100)")]
		public string ImageName { get; set; }
		
		[NotMapped]
		public IFormFile ImageFile { get; set; }

		[NotMapped]
		public string ImageSrc { get; set; }
	}
}
