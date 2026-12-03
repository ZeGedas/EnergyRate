using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace EnergyRate.Migrations
{
    /// <inheritdoc />
    public partial class AddImageSettings : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "ImageBackground",
                table: "Drinks",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<double>(
                name: "ImageOffsetX",
                table: "Drinks",
                type: "double precision",
                nullable: false,
                defaultValue: 0.0);

            migrationBuilder.AddColumn<double>(
                name: "ImageOffsetY",
                table: "Drinks",
                type: "double precision",
                nullable: false,
                defaultValue: 0.0);

            migrationBuilder.AddColumn<double>(
                name: "ImageScale",
                table: "Drinks",
                type: "double precision",
                nullable: false,
                defaultValue: 0.0);

            migrationBuilder.AddColumn<string>(
                name: "ImageBackground",
                table: "Brands",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<double>(
                name: "ImageOffsetX",
                table: "Brands",
                type: "double precision",
                nullable: false,
                defaultValue: 0.0);

            migrationBuilder.AddColumn<double>(
                name: "ImageOffsetY",
                table: "Brands",
                type: "double precision",
                nullable: false,
                defaultValue: 0.0);

            migrationBuilder.AddColumn<double>(
                name: "ImageScale",
                table: "Brands",
                type: "double precision",
                nullable: false,
                defaultValue: 0.0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ImageBackground",
                table: "Drinks");

            migrationBuilder.DropColumn(
                name: "ImageOffsetX",
                table: "Drinks");

            migrationBuilder.DropColumn(
                name: "ImageOffsetY",
                table: "Drinks");

            migrationBuilder.DropColumn(
                name: "ImageScale",
                table: "Drinks");

            migrationBuilder.DropColumn(
                name: "ImageBackground",
                table: "Brands");

            migrationBuilder.DropColumn(
                name: "ImageOffsetX",
                table: "Brands");

            migrationBuilder.DropColumn(
                name: "ImageOffsetY",
                table: "Brands");

            migrationBuilder.DropColumn(
                name: "ImageScale",
                table: "Brands");
        }
    }
}
