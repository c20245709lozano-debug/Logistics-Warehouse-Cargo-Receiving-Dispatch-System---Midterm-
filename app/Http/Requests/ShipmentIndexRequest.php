<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ShipmentIndexRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'search' => ['nullable', 'string', 'max:255'],
            'status' => ['nullable', 'in:all,stored,dispatched'],
            'arrival_date' => ['nullable', 'date_format:Y-m-d'],
        ];
    }

    public function messages(): array
    {
        return [
            'status.in' => 'The selected shipment status is invalid.',
            'arrival_date.date_format' => 'The arrival date must use YYYY-MM-DD format.',
        ];
    }

    public function filters(): array
    {
        return [
            'search' => trim((string) $this->validated('search', '')),
            'status' => $this->validated('status', 'all'),
            'arrival_date' => $this->validated('arrival_date', ''),
        ];
    }
}
