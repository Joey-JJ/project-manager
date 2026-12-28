using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ProjectManager.Api.Common.Database.Migrations;

/// <inheritdoc />
public partial class AddRules : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "Rules",
            columns: table => new
            {
                Id = table.Column<Guid>(type: "uuid", nullable: false),
                EntityTypeId = table.Column<Guid>(type: "uuid", nullable: false),
                PropertyId = table.Column<Guid>(type: "uuid", nullable: true),
                RelationshipId = table.Column<Guid>(type: "uuid", nullable: true),
                Side = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: true),
                ConditionPropertyId = table.Column<Guid>(type: "uuid", nullable: true),
                ConditionOptionId = table.Column<Guid>(type: "uuid", nullable: true),
                ConditionYesNo = table.Column<bool>(type: "boolean", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Rules", x => x.Id);
                table.CheckConstraint("CK_Rules_Condition", "num_nonnulls(\"ConditionOptionId\", \"ConditionYesNo\") = num_nonnulls(\"ConditionPropertyId\")\nAND (\"ConditionPropertyId\" IS NULL OR \"RelationshipId\" IS NOT NULL)");
                table.CheckConstraint("CK_Rules_PropertyOrRelationship", "num_nonnulls(\"PropertyId\", \"RelationshipId\") = 1\nAND (\"RelationshipId\" IS NULL) = (\"Side\" IS NULL)");
                table.ForeignKey(
                    name: "FK_Rules_EntityTypes_EntityTypeId",
                    column: x => x.EntityTypeId,
                    principalTable: "EntityTypes",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
                table.ForeignKey(
                    name: "FK_Rules_Options_ConditionOptionId",
                    column: x => x.ConditionOptionId,
                    principalTable: "Options",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
                table.ForeignKey(
                    name: "FK_Rules_Properties_ConditionPropertyId",
                    column: x => x.ConditionPropertyId,
                    principalTable: "Properties",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
                table.ForeignKey(
                    name: "FK_Rules_Properties_PropertyId",
                    column: x => x.PropertyId,
                    principalTable: "Properties",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
                table.ForeignKey(
                    name: "FK_Rules_Relationships_RelationshipId",
                    column: x => x.RelationshipId,
                    principalTable: "Relationships",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateIndex(
            name: "IX_Rules_ConditionOptionId",
            table: "Rules",
            column: "ConditionOptionId");

        migrationBuilder.CreateIndex(
            name: "IX_Rules_ConditionPropertyId",
            table: "Rules",
            column: "ConditionPropertyId");

        migrationBuilder.CreateIndex(
            name: "IX_Rules_EntityTypeId",
            table: "Rules",
            column: "EntityTypeId");

        migrationBuilder.CreateIndex(
            name: "IX_Rules_PropertyId_RelationshipId_Side_ConditionPropertyId_Co~",
            table: "Rules",
            columns: new[] { "PropertyId", "RelationshipId", "Side", "ConditionPropertyId", "ConditionOptionId", "ConditionYesNo" },
            unique: true)
            .Annotation("Npgsql:NullsDistinct", false);

        migrationBuilder.CreateIndex(
            name: "IX_Rules_RelationshipId",
            table: "Rules",
            column: "RelationshipId");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "Rules");
    }
}
