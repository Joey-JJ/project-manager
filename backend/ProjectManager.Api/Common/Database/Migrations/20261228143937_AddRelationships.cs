using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ProjectManager.Api.Common.Database.Migrations;

/// <inheritdoc />
public partial class AddRelationships : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "Relationships",
            columns: table => new
            {
                Id = table.Column<Guid>(type: "uuid", nullable: false),
                WorkspaceId = table.Column<Guid>(type: "uuid", nullable: false),
                SourceTypeId = table.Column<Guid>(type: "uuid", nullable: false),
                TargetTypeId = table.Column<Guid>(type: "uuid", nullable: false),
                Name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false, collation: "case_insensitive"),
                InverseName = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Relationships", x => x.Id);
                table.ForeignKey(
                    name: "FK_Relationships_EntityTypes_SourceTypeId",
                    column: x => x.SourceTypeId,
                    principalTable: "EntityTypes",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
                table.ForeignKey(
                    name: "FK_Relationships_EntityTypes_TargetTypeId",
                    column: x => x.TargetTypeId,
                    principalTable: "EntityTypes",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
                table.ForeignKey(
                    name: "FK_Relationships_Workspaces_WorkspaceId",
                    column: x => x.WorkspaceId,
                    principalTable: "Workspaces",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateIndex(
            name: "IX_Relationships_SourceTypeId_TargetTypeId_Name",
            table: "Relationships",
            columns: new[] { "SourceTypeId", "TargetTypeId", "Name" },
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_Relationships_TargetTypeId",
            table: "Relationships",
            column: "TargetTypeId");

        migrationBuilder.CreateIndex(
            name: "IX_Relationships_WorkspaceId",
            table: "Relationships",
            column: "WorkspaceId");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "Relationships");
    }
}
