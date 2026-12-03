using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace EnergyRate.Migrations
{
    /// <inheritdoc />
    public partial class AddUniqueDrinkNameIndex : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Drinks_BrandId",
                table: "Drinks");

            migrationBuilder.CreateIndex(
                name: "IX_Drinks_BrandId_Name",
                table: "Drinks",
                columns: new[] { "BrandId", "Name" },
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Drinks_BrandId_Name",
                table: "Drinks");

            migrationBuilder.CreateIndex(
                name: "IX_Drinks_BrandId",
                table: "Drinks",
                column: "BrandId");
        }
    }
}
