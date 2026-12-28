using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ProjectManager.Api.Common.Database.Migrations;

/// <inheritdoc />
public partial class AddLinks : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "Links",
            columns: table => new
            {
                Id = table.Column<Guid>(type: "uuid", nullable: false),
                RelationshipId = table.Column<Guid>(type: "uuid", nullable: false),
                SourceEntityId = table.Column<Guid>(type: "uuid", nullable: false),
                TargetEntityId = table.Column<Guid>(type: "uuid", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Links", x => x.Id);
                table.ForeignKey(
                    name: "FK_Links_Entities_SourceEntityId",
                    column: x => x.SourceEntityId,
                    principalTable: "Entities",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
                table.ForeignKey(
                    name: "FK_Links_Entities_TargetEntityId",
                    column: x => x.TargetEntityId,
                    principalTable: "Entities",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
                table.ForeignKey(
                    name: "FK_Links_Relationships_RelationshipId",
                    column: x => x.RelationshipId,
                    principalTable: "Relationships",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateIndex(
            name: "IX_Links_RelationshipId_SourceEntityId_TargetEntityId",
            table: "Links",
            columns: new[] { "RelationshipId", "SourceEntityId", "TargetEntityId" },
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_Links_SourceEntityId",
            table: "Links",
            column: "SourceEntityId");

        migrationBuilder.CreateIndex(
            name: "IX_Links_TargetEntityId",
            table: "Links",
            column: "TargetEntityId");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "Links");
    }
}
