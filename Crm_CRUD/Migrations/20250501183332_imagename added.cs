using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Crm_CRUD.Migrations
{
    /// <inheritdoc />
    public partial class imagenameadded : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "ImageName",
                table: "CrmCandidate",
                type: "nvarchar(100)",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ImageName",
                table: "CrmCandidate");
        }
    }
}
