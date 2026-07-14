from datetime import datetime
from decimal import Decimal

class KuwaitLabourCalculator:
    """
    Deterministic calculation engine for Kuwait Labour Law.
    """
    
    @staticmethod
    def calculate_indemnity_private_sector(salary: Decimal, start_date: str, end_date: str, termination_type: str = "termination") -> dict:
        """
        Calculates End of Service Indemnity for private sector employees.
        According to Article 51 of Law No. 6 of 2010.
        """
        try:
            start = datetime.strptime(start_date, "%Y-%m-%d")
            end = datetime.strptime(end_date, "%Y-%m-%d")
            
            days_worked = (end - start).days
            years_worked = days_worked / 365.25
            
            if years_worked < 0:
                raise ValueError("End date must be after start date.")
                
            # Basic rule: 15 days pay for first 5 years, 1 month for rest
            # Monthly salary / 26 days = daily wage (Standard Kuwait calculation)
            daily_wage = salary / Decimal('26')
            
            first_five_years = min(years_worked, 5)
            remaining_years = max(0, years_worked - 5)
            
            total_indemnity = (Decimal(first_five_years) * Decimal('15') * daily_wage) + (Decimal(remaining_years) * Decimal('30') * daily_wage)
            
            # Cap at 1.5 years salary (18 months)
            max_indemnity = salary * Decimal('18')
            total_indemnity = min(total_indemnity, max_indemnity)
            
            # Apply resignation deductions (Article 53)
            if termination_type == "resignation":
                if years_worked < 3:
                    total_indemnity = Decimal('0')
                elif 3 <= years_worked < 5:
                    total_indemnity *= Decimal('0.5')
                elif 5 <= years_worked < 10:
                    total_indemnity *= Decimal('0.6667')
                # 10+ years gets full indemnity
                
            return {
                "years_worked": round(years_worked, 2),
                "daily_wage_kwd": float(round(daily_wage, 3)),
                "estimated_indemnity_kwd": float(round(total_indemnity, 3)),
                "capped_applied": total_indemnity == max_indemnity,
                "legal_article": "Article 51 and 53 of Law No. 6 of 2010"
            }
            
        except Exception as e:
            return {"error": str(e)}

if __name__ == "__main__":
    # Test
    calc = KuwaitLabourCalculator()
    result = calc.calculate_indemnity_private_sector(Decimal('1380'), "2021-08-29", "2026-08-18", "termination")
    print(result)
