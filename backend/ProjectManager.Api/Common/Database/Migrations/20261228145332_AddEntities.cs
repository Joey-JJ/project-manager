using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ProjectManager.Api.Common.Database.Migrations;

/// <inheritdoc />
public partial class AddEntities : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "Entities",
            columns: table => new
            {
                Id = table.Column<Guid>(type: "uuid", nullable: false),
                EntityTypeId = table.Column<Guid>(type: "uuid", nullable: false),
                Name = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Entities", x => x.Id);
                table.ForeignKey(
                    name: "FK_Entities_EntityTypes_EntityTypeId",
                    column: x => x.EntityTypeId,
                    principalTable: "EntityTypes",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateTable(
            name: "Values",
            columns: table => new
            {
                EntityId = table.Column<Guid>(type: "uuid", nullable: false),
                PropertyId = table.Column<Guid>(type: "uuid", nullable: false),
                Text = table.Column<string>(type: "character varying(10000)", maxLength: 10000, nullable: true),
                Number = table.Column<decimal>(type: "numeric", nullable: true),
                Date = table.Column<DateOnly>(type: "date", nullable: true),
                YesNo = table.Column<bool>(type: "boolean", nullable: true),
                OptionId = table.Column<Guid>(type: "uuid", nullable: true),
                UserId = table.Column<Guid>(type: "uuid", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Values", x => new { x.EntityId, x.PropertyId });
                table.CheckConstraint("CK_Values_ExactlyOneFilledIn", "num_nonnulls(\"Text\", \"Number\", \"Date\", \"YesNo\", \"OptionId\", \"UserId\") = 1");
                table.ForeignKey(
                    name: "FK_Values_AspNetUsers_UserId",
                    column: x => x.UserId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
                table.ForeignKey(
                    name: "FK_Values_Entities_EntityId",
                    column: x => x.EntityId,
                    principalTable: "Entities",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
                table.ForeignKey(
                    name: "FK_Values_Options_OptionId",
                    column: x => x.OptionId,
                    principalTable: "Options",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
                table.ForeignKey(
                    name: "FK_Values_Properties_PropertyId",
                    column: x => x.PropertyId,
                    principalTable: "Properties",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateIndex(
            name: "IX_Entities_EntityTypeId",
            table: "Entities",
            column: "EntityTypeId");

        migrationBuilder.CreateIndex(
            name: "IX_Values_OptionId",
            table: "Values",
            column: "OptionId");

        migrationBuilder.CreateIndex(
            name: "IX_Values_PropertyId",
            table: "Values",
            column: "PropertyId");

        migrationBuilder.CreateIndex(
            name: "IX_Values_UserId",
            table: "Values",
            column: "UserId");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "Values");

        migrationBuilder.DropTable(
            name: "Entities");
    }
}
