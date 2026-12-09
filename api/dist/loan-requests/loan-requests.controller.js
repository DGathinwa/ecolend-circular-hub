"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoanRequestsController = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const roles_decorator_1 = require("../auth/roles.decorator");
const roles_guard_1 = require("../auth/roles.guard");
const loan_requests_service_1 = require("./loan-requests.service");
class CreateLoanDto {
    toolId;
    dueDate;
}
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], CreateLoanDto.prototype, "toolId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateLoanDto.prototype, "dueDate", void 0);
class UpdateLoanDto {
    status;
    returnDate;
}
__decorate([
    (0, class_validator_1.IsEnum)(client_1.LoanStatus),
    __metadata("design:type", String)
], UpdateLoanDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], UpdateLoanDto.prototype, "returnDate", void 0);
let LoanRequestsController = class LoanRequestsController {
    loanRequestsService;
    constructor(loanRequestsService) {
        this.loanRequestsService = loanRequestsService;
    }
    create(req, dto) {
        return this.loanRequestsService.create(req.user.userId, dto.toolId, dto.dueDate);
    }
    findMine(req) {
        return this.loanRequestsService.findByUser(req.user.userId);
    }
    findAll() {
        return this.loanRequestsService.findAll();
    }
    updateStatus(id, dto) {
        return this.loanRequestsService.updateStatus(id, dto.status, dto.returnDate);
    }
};
exports.LoanRequestsController = LoanRequestsController;
__decorate([
    (0, common_1.Post)('loan-requests'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, CreateLoanDto]),
    __metadata("design:returntype", void 0)
], LoanRequestsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('loan-requests/my'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], LoanRequestsController.prototype, "findMine", null);
__decorate([
    (0, common_1.Get)(['loan-requests', 'admin/loan-requests']),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], LoanRequestsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Patch)(['loan-requests/:id', 'admin/loan-requests/:id']),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateLoanDto]),
    __metadata("design:returntype", void 0)
], LoanRequestsController.prototype, "updateStatus", null);
exports.LoanRequestsController = LoanRequestsController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [loan_requests_service_1.LoanRequestsService])
], LoanRequestsController);
//# sourceMappingURL=loan-requests.controller.js.map